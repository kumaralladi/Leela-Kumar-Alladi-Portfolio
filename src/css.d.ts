// Declares CSS files as valid side-effect imports for Vite
declare module "*.css" {
  const _: string;
  export default _;
}
