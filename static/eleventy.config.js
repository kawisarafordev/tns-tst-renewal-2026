export default function (eleventyConfig) {
  eleventyConfig.addGlobalData("layout", "layouts/base.liquid");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  return {
    dir: { input: "src", output: ".generated" },
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
  };
}
