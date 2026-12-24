import { expect, test, type Page } from "@playwright/test";

const canOrder = Boolean(process.env.NEXT_PUBLIC_CONTACT);
const cdn = "https://cdn.jsdelivr.net/**";

const open = (page: Page) => page.goto("/", { waitUntil: "networkidle" });
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

test("every heading and paragraph fits on the screen", async ({ page }) => {
  await open(page);
  const width = page.viewportSize()!.width;
  // The cards and the wall of pictures move sideways on purpose.
  const texts = await page.locator("h1, h2, section p").evaluateAll((all) =>
    all
      .filter((text) => !text.closest("button, .group\\/product"))
      .map((text) => {
        // The place in the layout: texts slide in when they come into view.
        let left = 0;
        let box = text as HTMLElement | null;
        for (; box; box = box.offsetParent as HTMLElement | null) left += box.offsetLeft;
        const width = (text as HTMLElement).offsetWidth;
        return { name: text.textContent, left, right: left + width, width };
      })
  );
  expect(texts.length).toBeGreaterThan(10);
  for (const { name, left, right, width: wide } of texts) {
    expect(left, `${name}`).toBeGreaterThanOrEqual(0);
    expect(right, `${name}`).toBeLessThanOrEqual(width);
    if (width < 400) expect(wide, `${name}`).toBeGreaterThan(100);
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(width);
});

test("the photos of the opening and the About section appear", async ({ page }) => {
  await open(page);
  for (const name of ["Carved wooden chair with lattice sides", "Two carved wooden armchairs"]) {
    const photo = page.getByRole("img", { name });
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        photo.evaluate((img: HTMLImageElement) => {
          let opacity = img.naturalWidth > 0 ? 1 : 0;
          for (let e: Element | null = img; e; e = e.parentElement) {
            opacity *= Number(getComputedStyle(e).opacity);
          }
          return opacity;
        })
      )
      .toBe(1);
    await expect(photo).toBeInViewport({ ratio: 0.5 });
  }
});

test("the menu leads to every section", async ({ page }, info) => {
  await open(page);
  const names = ["About", "Process", "Pieces", "Gallery", "Questions"];
  if (canOrder) names.push("Order");
  for (const name of names) {
    if (info.project.name === "phone") {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    await page.getByRole("navigation").getByRole("link", { name }).click();
    await expect(page).toHaveURL(`/#${name.toLowerCase()}`);
    await expect
      .poll(() =>
        page
          .locator(`#${name.toLowerCase()}`)
          .evaluate((section) => Math.abs(section.getBoundingClientRect().top))
      )
      .toBeLessThan(5);
    if (info.project.name === "phone") {
      await expect(page.getByRole("navigation")).toBeHidden();
    }
  }
  await expect(page.locator('nav a[href="#order"]')).toHaveCount(canOrder ? 1 : 0);
});

test("a card shows the piece and closes with Esc, the button or a click outside", async ({ page }) => {
  await open(page);
  const card = page.getByRole("button", { name: /Bahari Lounge Chair/ }).first();
  const dialog = page.getByRole("dialog", { name: "Bahari Lounge Chair" });
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  const before = await scrollY(page);

  for (const close of [
    () => page.mouse.click(3, 400),
    () => dialog.getByRole("button", { name: "Close" }).click(),
    () => page.keyboard.press("Escape"),
  ]) {
    await card.click();
    await expect(dialog).toContainText("80 × 75 × 85 cm");
    await expect(dialog).toContainText("Mvule hardwood");
    await expect(dialog.locator("img")).toHaveCount(2);
    await close();
    await expect(dialog).toBeHidden();
  }
  // The Tab key stays in the open card, and afterwards goes on where it was.
  await card.click();
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => Boolean(document.activeElement?.closest("#top")))
    ).toBe(false);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
  expect(Math.abs((await scrollY(page)) - before)).toBeLessThan(5);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("the titles of the cards stand out from the paper", async ({ page }) => {
  await open(page);
  const { ink, paper } = await page
    .getByRole("button", { name: /Bahari Lounge Chair/ })
    .first()
    .evaluate((card) => {
      const canvas = document.createElement("canvas").getContext("2d")!;
      const light = (color: string) => {
        canvas.fillStyle = color;
        canvas.fillRect(0, 0, 1, 1);
        const [r, g, b] = canvas.getImageData(0, 0, 1, 1).data;
        return (r + g + b) / 3;
      };
      return {
        ink: light(getComputedStyle(card.querySelector("p")!).color),
        paper: light(getComputedStyle(card).backgroundColor),
      };
    });
  expect(Math.abs(paper - ink)).toBeGreaterThan(150);
});

test("ordering is offered only when there is a contact", async ({ page }) => {
  await open(page);
  const whatsapp = page.getByRole("link", { name: "Order with WhatsApp" });
  const email = page.getByRole("link", { name: "Order by email" });
  if (!canOrder) {
    await page.getByRole("button", { name: /Songeza Kiti/ }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(whatsapp).toHaveCount(0);
    await expect(email).toHaveCount(0);
    return;
  }
  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/254700000001\?text=Hello/);
  await expect(email).toHaveAttribute("href", /^mailto:orders@example\.com\?/);
  await page.getByRole("button", { name: /Songeza Kiti/ }).first().click();
  await expect(
    page.getByRole("dialog").getByRole("link", { name: "Order with WhatsApp" })
  ).toHaveAttribute("href", /Songeza%20Kiti/);
});

test("nothing on the page leads nowhere", async ({ page }) => {
  await open(page);
  const targets = await page
    .locator("a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  for (const target of targets.filter((href) => href.startsWith("#"))) {
    await expect(page.locator(target)).toHaveCount(1);
  }
  // The wall of pictures only shows: a click must not throw you to the top.
  const wall = page.getByAltText("Kivuli Daybed, sketch").first();
  await page.evaluate(() => scrollTo({ top: 2500, behavior: "instant" }));
  await page.waitForTimeout(500);
  await wall.dispatchEvent("click");
  await page.waitForTimeout(300);
  expect(await scrollY(page)).toBeGreaterThan(2400);
  await expect(page).toHaveURL("/");
});

test("the answer is open, the tab and shared links say who it is", async ({ page }) => {
  await open(page);
  await expect(page.getByText("For now, we work based on orders.")).toBeVisible();
  await expect(page).toHaveTitle(/Bahari Studio/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
});

test("the coloured lines stay in the last section", async ({ page }) => {
  await open(page);
  const top = await page
    .locator("#order svg")
    .evaluate((svg) => svg.getBoundingClientRect().top + window.scrollY);
  expect(top).toBeGreaterThan(3000);
});

test.describe("hand gestures", () => {
  // Stands in for the hand detection: it always sees the same hand.
  const detector = (indexTip: number) => `
    window.Hands = class {
      setOptions() {}
      onResults(callback) { this.callback = callback; }
      async send() {
        const hand = Array.from({ length: 21 }, () => ({ x: 0, y: 0.5, z: 0 }));
        for (const tip of [12, 16, 20]) hand[tip].y = 0.8;
        hand[8].y = ${indexTip};
        this.callback({ multiHandLandmarks: [hand] });
      }
      close() {}
    };`;

  test("nothing is loaded and no camera is asked for by itself", async ({ page }) => {
    const foreign: string[] = [];
    page.on("request", (request) => {
      if (!/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(request.url())) foreign.push(request.url());
    });
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = () => {
        document.title = "asked";
        return Promise.reject(new Error());
      };
    });
    await open(page);
    await page.waitForTimeout(500);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    const button = page.getByRole("button", { name: "Hand gestures" });
    await button.click();
    await expect(page.getByRole("button", { name: "Turn on camera" })).toBeFocused();
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => Boolean(document.activeElement?.closest("#top")))
    ).toBe(false);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(button).toBeFocused();
    expect(foreign).toEqual([]);
    await expect(page).not.toHaveTitle("asked");
  });

  test("a fist scrolls down, a finger up, and the button stops it", async ({ page }) => {
    let tip = 0.8;
    await page.route(cdn, (route) =>
      route.fulfill({
        contentType: "text/javascript",
        headers: { "access-control-allow-origin": "*" },
        body: detector(tip),
      })
    );
    const start = async () => {
      await page.getByRole("button", { name: "Hand gestures" }).click();
      await page.getByRole("button", { name: "Turn on camera" }).click();
    };
    const stop = page.getByRole("button", { name: "Turn camera off" });

    await open(page);
    await start();
    await expect.poll(() => scrollY(page)).toBeGreaterThan(100);
    await stop.click();
    await page.waitForTimeout(200);
    const rest = await scrollY(page);
    await page.waitForTimeout(400);
    expect(await scrollY(page)).toBe(rest);

    tip = 0.2;
    await page.reload({ waitUntil: "networkidle" });
    await page.evaluate(() => scrollTo({ top: 2000, behavior: "instant" }));
    await start();
    await expect.poll(() => scrollY(page)).toBeLessThan(1900);
    await stop.click();
  });

  test("a refused camera is explained and does not block the page", async ({ page }) => {
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = () =>
        Promise.reject(new DOMException("no", "NotAllowedError"));
    });
    await open(page);
    await page.getByRole("button", { name: "Hand gestures" }).click();
    await page.getByRole("button", { name: "Turn on camera" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("main, body").getByText("did not allow the camera")).toBeVisible();
    await page.getByRole("button", { name: "Close message" }).click();
    await expect(page.getByText("did not allow the camera")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Hand gestures" })).toBeVisible();
  });

  test("a failed download is explained and the camera goes off", async ({ page }) => {
    await page.route(cdn, (route) => route.abort());
    await open(page);
    await page.getByRole("button", { name: "Hand gestures" }).click();
    await page.getByRole("button", { name: "Turn on camera" }).click();
    await expect(page.getByText("could not be started")).toBeVisible();
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.srcObject)).toBeNull();
  });
});
