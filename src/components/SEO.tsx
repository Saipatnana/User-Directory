import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description?: string;
  type?: string;
  name?: string;
  image?: string;
}

export default function SEO({
  title,
  description = "A comprehensive user directory and management application.",
  type = "website",
  name = "User Directory",
  image = "/og-image.jpg",
}: SEOProps) {
  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={name} />

      {/* Twitter tags */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
