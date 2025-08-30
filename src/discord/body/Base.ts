import { Loader } from "../../Loader";
import { EmbedManager } from "./embed/EmbedManager";
import { Structure } from "./embed/base/Structure";

export class Base extends Structure {
  private content: string | null = null;
  private username: string | null = null;
  private avatar: string | null = null;
  private textToSpeech: boolean = false;
  private threadName: string | null = null;

  private embeds: EmbedManager[] = [];

  constructor() {
    super();
  }

  public static make(): Base {
    return new Base();
  }

  public setContent(content: string): Base {
    this.content = content;
    return this;
  }

  public getContent(): string | null {
    return this.content;
  }

  public setUsername(username: string): Base {
    this.username = username;
    return this;
  }

  public getUsername(): string | null {
    return this.username;
  }

  public setAvatar(avatar: string): Base {
    this.avatar = avatar;
    return this;
  }

  public getAvatar(): string | null {
    return this.avatar;
  }

  public setTextToSpeech(textToSpeech: boolean): Base {
    this.textToSpeech = textToSpeech;
    return this;
  }

  public isTextToSpeech(): boolean {
    return this.textToSpeech;
  }

  public addEmbed(embed: EmbedManager): Base {
    this.embeds.push(embed);
    return this;
  }

  public resetEmbeds(): Base {
    this.embeds = [];
    return this;
  }

  public getEmbeds(): EmbedManager[] {
    return this.embeds;
  }

  public setForumTitle(forumTitle: string): Base {
    this.threadName = forumTitle;
    return this;
  }

  public getForumTitle(): string | null {
    return this.threadName;
  }

  public isForum(): boolean {
    return this.threadName !== null;
  }

  /** build(): validates the content before sending */
  public build(): boolean {
    const avatar = this.getAvatar();
    if (avatar !== null && !Loader.getInstance().isValidUrl(avatar)) return false;
    if (this.getContent() === null && this.getEmbeds().length === 0) return false;
    if (this.getContent() !== null && this.getContent()?.length === 0) return false;

    return true;
  }

  /** converts to flat object */
  public toArray(): Record<string, any> {
    const result: Record<string, any> = {};

    result["tts"] = this.isTextToSpeech();

    if (this.getContent() !== null) result["content"] = this.getContent();
    if (this.getUsername() !== null) result["username"] = this.getUsername();
    if (this.getAvatar() !== null) result["avatar_url"] = this.getAvatar();

    const embedList: any[] = [];
    this.getEmbeds().forEach(embed => {
      embedList.push(Loader.getInstance().formatToJson(Object.entries(embed.toArray())));
    });

    if (embedList.length > 0) {
      result["embeds"] = embedList;
    }

    if (this.isForum()) result["thread_name"] = this.getForumTitle();

    return result;
  }

  public toString(): string {
    return `Base(content=${this.getContent()},username=${this.getUsername()},avatar=${this.getAvatar()};embeds=Array(${this.getEmbeds().length}))`;
  }

  public toJson(): string {
    return Loader.getInstance().formatToJson(Object.entries(this.toArray()));
  }

  private quote(str: string): string {
    return `"${str}"`;
  }
}