import type { ReactNode } from 'react';
import Card from 'react-bootstrap/Card';

type FormCardProps = {
  title: string;
  headerClassName?: string;
  variant?: string;
  children: ReactNode;
};

export function FormCard({ title, headerClassName, variant, children }: FormCardProps) {
  return (
    <Card className="shadow-sm mb-4" border={variant}>
      <Card.Header className={headerClassName}>
        <Card.Title as="h4" className="mb-0">
          {title}
        </Card.Title>
      </Card.Header>
      <Card.Body>{children}</Card.Body>
    </Card>
  );
}
