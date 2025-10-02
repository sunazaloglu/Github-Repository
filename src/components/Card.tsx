import type { ReactNode } from "react";
import RBCard from "react-bootstrap/Card";
//elias olarak kullandik
function Card({ children }: { children: ReactNode }) {
  //reactin render edebildigi butun elemanlari temsil eder
  return <RBCard className="shadow-sm p-3 card-elevate">{children}</RBCard>;
}

export default Card;
