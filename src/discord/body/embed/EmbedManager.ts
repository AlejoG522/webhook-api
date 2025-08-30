import { Loader } from "../../../Loader";
import { Structure } from "./base/Structure";
import { BodyException } from "./base/BodyException";
import { Author } from "./components/Author";
import { Field } from "./components/Field";
import { Footer } from "./components/Footer";
import { Thumbnail } from "./components/Thumbnail";
import { Image } from "./components/Image";
import { Timestamp } from "./components/Timestamp";
import { EmbedColors } from "./EmbedColors";

export class EmbedManager extends Structure {
  private title: string;
  private description: string;
  private color: number;

  private author: Author | null = null;
  private fields: Field[] = [];
  private footer: Footer | null = null;
  private thumbnail: Thumbnail | null = null;
  private image: Image | null = null;
  private timestamp: Timestamp | null = null;

  constructor(title: string, description: string, color: number = EmbedColors.Default) {
    super();
    this.title = title;
    this.description = description;
    this.color = color;
  }

  public static make(title: string, description: string, color?: number): EmbedManager {
    return new EmbedManager(title, description, color ?? EmbedColors.Default);
  }

  public setTitle(title: string): this {
    this.title = title;
    return this;
  }

  public getTitle(): string {
    return this.title;
  }

  public setDescription(description: string): this {
    this.description = description;
    return this;
  }

  public getDescription(): string {
    return this.description;
  }

  public setColor(color: number): this {
    this.color = color;
    return this;
  }

  public getColor(): number {
    return this.color;
  }

  public setAuthor(author: Author): this {
    if (!author.build()) throw new BodyException("Author is invalid: " + author);
    this.author = author;
    return this;
  }

  public removeAuthor(): this {
    this.author = null;
    return this;
  }

  public getAuthor(): Author | null {
    return this.author;
  }

  public addField(field: Field): this {
    if (!field.build()) throw new BodyException("Field is invalid: " + field);
    this.fields.push(field);
    return this;
  }

  public resetFields(): this {
    this.fields = [];
    return this;
  }

  public getFields(): Field[] {
    return this.fields;
  }

  public setFooter(footer: Footer): this {
    if (!footer.build()) throw new BodyException("Footer is invalid: " + footer);
    this.footer = footer;
    return this;
  }

  public removeFooter(): this {
    this.footer = null;
    return this;
  }

  public getFooter(): Footer | null {
    return this.footer;
  }

  public setThumbnail(thumbnail: Thumbnail): this {
    if (!thumbnail.build()) throw new BodyException("Thumbnail is invalid: " + thumbnail);
    this.thumbnail = thumbnail;
    return this;
  }

  public removeThumbnail(): this {
    this.thumbnail = null;
    return this;
  }

  public getThumbnail(): Thumbnail | null {
    return this.thumbnail;
  }

  public setImage(image: Image): this {
    if (!image.build()) throw new BodyException("Image is invalid: " + image);
    this.image = image;
    return this;
  }

  public removeImage(): this {
    this.image = null;
    return this;
  }

  public getImage(): Image | null {
    return this.image;
  }

  public setTimestamp(timestamp: Timestamp): this {
    if (!timestamp.build()) throw new BodyException("Timestamp is invalid: " + timestamp);
    this.timestamp = timestamp;
    return this;
  }

  public removeTimestamp(): this {
    this.timestamp = null;
    return this;
  }

  public getTimestamp(): Timestamp | null {
    return this.timestamp;
  }

  public build(): boolean {
    return (this.title.length > 0 && this.description.length > 0) || this.fields.length > 0;
  }

  public toArray(): Record<string, any> {
    const result: Record<string, any> = {
      title: this.title,
      description: this.description,
      color: this.color
    };

    if (this.author) result["author"] = this.author.toArray();
    if (this.footer) result["footer"] = this.footer.toArray();
    if (this.thumbnail) result["thumbnail"] = this.thumbnail.toArray();
    if (this.image) result["image"] = this.image.toArray();
    if (this.timestamp) result["timestamp"] = this.timestamp.getFormatted();

    const fieldList: any[] = [];
    this.fields.forEach(field => {
      fieldList.push(Loader.getInstance().formatToJson(Object.entries(field.toArray())));
    });

    if (fieldList.length > 0) result["fields"] = fieldList;

    return result;
  }

  public toString(): string {
    return `EmbedManager(title=${this.title}, description=${this.description}, color=${this.color}, fields=${this.fields.length})`;
  }
}