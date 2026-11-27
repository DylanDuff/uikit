import {
  cloneVNode,
  Comment,
  Fragment,
  Text,
  type ComponentPublicInstance,
  type FunctionalComponent,
  type VNode,
} from "vue"

/** The first element or component in a slot's output, looking inside fragments. */
export function firstElement(nodes: VNode[] | undefined): VNode | undefined {
  for (const node of nodes ?? []) {
    if (node.type === Fragment) {
      const inner = firstElement(node.children as VNode[])
      if (inner) {
        return inner
      }
    } else if (node.type !== Comment && node.type !== Text) {
      return node
    }
  }
  return undefined
}

/** The first DOM element a rendered vnode produced (a component's root may be a fragment). */
function renderedElement(vnode: VNode): Element | null {
  if (vnode.el instanceof Element) {
    return vnode.el
  }
  if (vnode.component) {
    return renderedElement(vnode.component.subTree)
  }
  if (Array.isArray(vnode.children)) {
    for (const child of vnode.children as VNode[]) {
      const element = renderedElement(child)
      if (element) {
        return element
      }
    }
  }
  return null
}

type RefCallback = (value: unknown) => void
const elementRefs = new WeakMap<RefCallback, RefCallback>()

/**
 * A ref that always receives an element: a component child's ref gets its
 * instance, whose `$el` is only an anchor when it renders a fragment (UI
 * SDK's Radio adds a hidden input beside its button). Cached per ref, so
 * re-renders don't unbind and rebind the part.
 */
function elementRef(ref: RefCallback): RefCallback {
  let wrapped = elementRefs.get(ref)
  if (!wrapped) {
    wrapped = (value) => {
      const instance = value as ComponentPublicInstance | null
      ref(!instance || instance instanceof Element ? instance : renderedElement(instance.$.subTree))
    }
    elementRefs.set(ref, wrapped)
  }
  return wrapped
}

/*
 * Renders its slot's first element with `props` merged on (classes and
 * styles join, listeners and refs run both), so a wrapper can make its
 * child the part instead of adding an element. UI SDK parts' #render
 * slot hands over the props to bind; pass them here:
 *
 *   <TooltipTrigger><template #render="{ props }">
 *     <AsChild :props="props"><slot /></AsChild>
 *   </template></TooltipTrigger>
 *
 * A component child receives them as attrs and must render its element
 * from the start (one that mounts later, like InputClear, is never seen:
 * wrap the element it renders instead).
 */
type Handler = (...args: unknown[]) => unknown

/**
 * Vue merges two listeners for one event into an array. Elements take
 * that, but a component may read `onClick` as a prop that must be one
 * function (UI SDK's Button treats it as an action and shows pending
 * while its promise runs), so arrays become one function that calls each
 * in order and returns the child's own result.
 */
function joinListeners(vnode: VNode): VNode {
  const props = vnode.props
  if (!props || typeof vnode.type === "string") {
    return vnode
  }
  for (const key in props) {
    const value = props[key]
    if (/^on[A-Z]/.test(key) && Array.isArray(value)) {
      const handlers = value as Handler[]
      props[key] = (...args: unknown[]) => {
        const results = handlers.map((handler) => handler?.(...args))
        return results.find((result) => result !== undefined)
      }
    }
  }
  return vnode
}

export const AsChild: FunctionalComponent<{ props: Record<string, unknown> }> = ({ props }, { slots }) => {
  const child = firstElement(slots.default?.())
  if (!child) {
    return null
  }
  const { ref } = props
  return joinListeners(
    cloneVNode(child, typeof ref === "function" ? { ...props, ref: elementRef(ref as RefCallback) } : props, true)
  )
}
AsChild.props = ["props"]
