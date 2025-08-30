import { Loader } from "../Loader";
import { Base } from "./body/Base";
import { BodyException } from "./body/embed/base/BodyException";


export class WebHook {
  private body: Base | null;

  constructor(private readonly url: string, body: Base) {
    this.body = body;
  }

  public static make(url: string, body: Base): WebHook {
    return new WebHook(url, body);
  }

  public getUrl(): string {
    return this.url;
  }

  public getBody(): Base | null {
    return this.body;
  }

  public setBody(body: Base): WebHook {
    this.body = body;
    return this;
  }

  public async send(): Promise<void> {
    if (this.getBody() == null) {
      throw new BodyException("Body of webhook is null");
    }

    const body = this.getBody();
    if (Loader.getInstance().isValidUrl(this.getUrl()) && body?.build()) {
      try {
        const response = await fetch(this.url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "CloverCube",
          },
          body: body?.toJson(),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
      } catch (e: any) {
        console.error("Webhook send error:", e.message);
      }
    } else {
      throw new BodyException("Url not valid: " + this.getUrl());
    }
  }
}