'use client';

import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiDoc({ spec }) {
  return (
    <div className="swagger-container">
      <SwaggerUI spec={spec} />
    </div>
  );
}
