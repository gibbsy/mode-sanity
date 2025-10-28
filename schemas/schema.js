// First, we must import the schema creator
import createSchema from "part:@sanity/base/schema-creator";
// Then import schema types from any plugins that might expose them
import schemaTypes from "all:part:@sanity/base/schema-type";

// We import object and document schemas
import project from "./project";
import projectCategory from "./projectCategory";
import home from "./home";
// import imageGallery from "./imageGallery";
import projectContent from "./projectContent";
import video from "./video";
import contentImage from "./contentImage";
import backgroundImage from "./backgroundImage";
import embedItem from "./embedItem";
import inlineStyle from "./inlineStyle";
import iframeEmbed from "./iframeEmbed";
import heroImage from "./heroImage";
import blockContent from "./blockContent";
import featuredProjects from "./featuredProjects";
import customList from "./customList";
import about from "./about";

// Then we give our schema to the builder and provide the result to Sanity
export default createSchema({
  name: "default",
  types: schemaTypes.concat([
    home,
    project,
    featuredProjects,
    customList,
    heroImage,
    contentImage,
    backgroundImage,
    inlineStyle,
    embedItem,
    iframeEmbed,
    projectCategory,
    projectContent,
    // imageGallery,
    video,
    blockContent,
    about,
  ]),
});
