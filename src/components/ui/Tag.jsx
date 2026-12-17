export default function Tag({ tone, children, title }) {
  return <span className={`tag ${tone ? `tag-${tone}` : ''}`} title={title}>{children}</span>;
}
