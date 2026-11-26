// Lets plain `tsc` resolve .vue imports. Template types are not checked
// without vue-tsc.
declare module "*.vue" {
  import type { DefineComponent } from "vue"
  const component: DefineComponent
  export default component
}
