import { Plugin, PluginType } from "@serenityjs/plugins";


class WebHookAPI extends Plugin {
  public readonly type = PluginType.Api;

  public constructor() {
    super("WebHookAPI", "1.0.1");
  }
}

// Main classes
export * from "./Loader"
export * from "./discord/WebHook"
export * from "./discord/body/Base";
export * from "./discord/body/embed/EmbedManager";
export * from "./discord/body/embed/EmbedColors";

// Components
export * from "./discord/body/embed/components/Author";
export * from "./discord/body/embed/components/Field";
export * from "./discord/body/embed/components/Footer";
export * from "./discord/body/embed/components/Thumbnail";
export * from "./discord/body/embed/components/Image";
export * from "./discord/body/embed/components/Timestamp";

// Base classes
export * from "./discord/body/embed/base/Structure";
export * from "./discord/body/embed/base/BodyException";
export * from "./discord/body/embed/base/Name";
export * from "./discord/body/embed/base/IconURL";
export * from "./discord/body/embed/base/URL";


export { WebHookAPI };

export default new WebHookAPI();

