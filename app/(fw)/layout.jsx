import Symbols from "../components/fw/Symbols";
import FwChrome from "../components/fw/chrome";

export default function FwLayout({ children }) {
  return (
    <div className="fw">
      <Symbols />
      <FwChrome>{children}</FwChrome>
    </div>
  );
}
