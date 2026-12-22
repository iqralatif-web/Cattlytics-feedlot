export function Breadcrumb({ parent, href, onParent, current }) {
  return (
    <nav className="cl-breadcrumb" aria-label="Breadcrumb">
      <a href={href} onClick={onParent}>{parent}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
