import { Icon } from './Art';
import Arch from './Arch';
import './Finished.css';

export default function Finished({ icon = 'party-popper', title, children }) {
  return (
    <div className="finished">
      <Arch tone="saffron" className="finished__arch"><Icon name={icon} /></Arch>
      <h1 className="finished__title">{title}</h1>
      {children}
    </div>
  );
}
