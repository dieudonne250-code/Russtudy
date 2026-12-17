import { Link } from 'react-router-dom';

/** Button or (when `to` is given) a router link styled as a button. */
export default function Button({ variant = 'primary', size, block, icon: Icon, iconRight: IconRight, to, className = '', children, ...rest }) {
  const classes = ['btn', `btn-${variant}`, size && `btn-${size}`, block && 'btn-block', className].filter(Boolean).join(' ');
  const inner = (
    <>
      {Icon && <Icon size={size === 'sm' ? 16 : 18} aria-hidden="true" />}
      {children}
      {IconRight && <IconRight size={size === 'sm' ? 16 : 18} aria-hidden="true" />}
    </>
  );
  if (to) {
    return <Link to={to} className={classes} {...rest}>{inner}</Link>;
  }
  return <button type="button" className={classes} {...rest}>{inner}</button>;
}
