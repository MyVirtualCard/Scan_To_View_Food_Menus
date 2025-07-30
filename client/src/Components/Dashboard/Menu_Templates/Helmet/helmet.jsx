import { Helmet } from "react-helmet";



const MenuCard = ({ getSpecificData }) => {
  const name = `${getSpecificData?.shopName}`;
  const image =
    getSpecificData?.logo?.url;
  const description=getSpecificData?.description;
  const URL_Alies=getSpecificData?.shopUsername;
    return (
    <>
      <Helmet>
        <title>{name}</title>
        <link rel="icon" type="image/svg+xml" href={image} />
        <meta name="title" content={name} />
        <meta
          name="description"
          content={description}
        />

        {/* <!-- Open Graph / Facebook --> */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${import.meta.env.VITE_APP_FRONTEND_API_URL}`} />
        <meta property="og:title" content={name} />
        <meta
          property="og:description"
          content={description}
        />
        <meta
          property="og:image"
          content={image}
        />

        {/* <!-- Twitter --> */}
        <meta property="twitter:card"   content={image} />
        <meta property="twitter:url" content={`${import.meta.env.VITE_APP_FRONTEND_API_URL}`} />
        <meta property="twitter:title" content={name} />
        <meta
          property="twitter:description"
          content={description}
        />
        <meta
          property="twitter:image"
          content={image}
        />
      </Helmet>
    </>
  );
};

export default MenuCard;