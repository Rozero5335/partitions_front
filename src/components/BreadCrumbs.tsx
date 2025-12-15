import { Breadcrumb } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { ROUTES } from "../Routes";

interface Crumb {
  label: string;
  path?: string;
}

export default function BreadCrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <Breadcrumb className="mt-3">
      <LinkContainer to={ROUTES.HOME}>
        <Breadcrumb.Item>Главная</Breadcrumb.Item>
      </LinkContainer>
      {crumbs.map((crumb, idx) => {
        if (crumb.path && idx !== crumbs.length - 1) {
          return (
            <LinkContainer to={crumb.path} key={idx}>
              <Breadcrumb.Item>{crumb.label}</Breadcrumb.Item>
            </LinkContainer>
          );
        }
        return (
          <Breadcrumb.Item active key={idx}>
            {crumb.label}
          </Breadcrumb.Item>
        );
      })}
    </Breadcrumb>
  );
}
