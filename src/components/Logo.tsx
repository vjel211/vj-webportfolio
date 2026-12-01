import { Link } from 'react-router-dom';

const Logo = () => (
  <Link
    to="/#home"
    aria-label="Von Orpia — home"
    className="shrink-0 rounded-lg border border-white/15 px-4 py-2 font-mono text-xl font-bold text-textPrimary"
  >
    <span aria-hidden="true">
      <span className="text-secondary">{'<'}</span> Von <span className="text-secondary">{'/>'}</span>
    </span>
  </Link>
);
export default Logo;
