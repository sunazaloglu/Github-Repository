import { Col, Row } from "react-bootstrap";
import Card from "./Card";

function SkeletonLoader() {
  return (
    <Row xs={1} md={2} className="g-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <Col key={index}>
          <Card>
            <div className="skeleton-content">
              <div className="skeleton-base skeleton-title"></div>
              <div className="skeleton-base skeleton-text"></div>
              <div className="skeleton-base skeleton-text short"></div>
              <div className="skeleton-meta">
                <div className="skeleton-base skeleton-badge"></div>
                <div className="skeleton-base skeleton-icon"></div>
                <div className="skeleton-base skeleton-icon"></div>
                <div className="skeleton-base skeleton-icon"></div>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default SkeletonLoader;
