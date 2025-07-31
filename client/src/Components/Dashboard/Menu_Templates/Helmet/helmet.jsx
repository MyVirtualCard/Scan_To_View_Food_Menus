import { Helmet } from "react-helmet";

const MenuCard = ({ getSpecificData }) => {
  console.log(getSpecificData);

  const name = getSpecificData?.shopName || "Default Title";
  const image = getSpecificData?.logo?.url || "https://your-default-image-url.com/default.jpg";
  const description = getSpecificData?.description || "Default description";
  const URL_Alias = getSpecificData?.shopUsername || "default";

  const siteUrl = `${import.meta.env.VITE_APP_FRONTEND_API_URL}/${URL_Alias}`;

  return (
    <>
      <Helmet>
        {/* General Meta Tags */}
        <title>{name}</title>
        <link rel="icon" type="image/svg+xml" href={image} />
     
        <meta name="title" content={name} />
        <meta name="description" content={description} />

        {/* Open Graph / Facebook Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={name} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={name} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Helmet>
    </>
  );
};

export default MenuCard;
