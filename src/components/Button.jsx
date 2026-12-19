// Reusable button. Pass `href` to render a link, otherwise a <button>.
export default function Button({ href, variant = 'primary', size, children, icon, ...rest }) {
  const className = `btn btn--${variant}${size ? ` btn--${size}` : ''}`
  const external = href && href.startsWith('http')
  const content = <>{icon}{children}</>
  if (href) {
    return (
      <a className={className} href={href} {...(external && { target: '_blank', rel: 'noreferrer' })} {...rest}>
        {content}
      </a>
    )
  }
  return <button className={className} {...rest}>{content}</button>
}
