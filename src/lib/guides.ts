/**
 * The "how to" steps and questions shown under each tool, and on the home page.
 *
 * Plain data only (no React): the app renders it, the build pre-renders it into each
 * page's HTML (so search engines see it without running JavaScript), and the questions
 * also go into the page's FAQ structured data. Keep the answers accurate to what the
 * tool really does.
 */

export interface Step {
  title: string;
  text: string;
}

export interface Question {
  q: string;
  a: string;
}

export interface PageGuide {
  /** Category label shown above a tool's heading. */
  label?: string;
  /** Heading for the steps, e.g. "How to merge PDF files". */
  howToTitle: string;
  steps: Step[];
  faq: Question[];
}

const PRIVATE: Question = {
  q: "Are my files uploaded?",
  a: "No. Your PDF is opened and processed in your browser, on your own device. It is never sent to a server, so nobody else can see it.",
};

export const HOME_GUIDE: PageGuide = {
  howToTitle: "How it works",
  steps: [
    { title: "Add a PDF", text: "Drop it in or choose it from your device. It is opened right here, in this tab." },
    { title: "Pick a tool", text: "Merge, split, compress, or add and remove watermarks, with a live preview of every change." },
    { title: "Download", text: "Save the result, or hand it straight to the next tool without re-uploading." },
  ],
  faq: [
    {
      q: "Is Yours PDF free?",
      a: "Yes. Every tool is free, with no account, no watermark added to your file, no daily limit and no file size limit.",
    },
    PRIVATE,
    {
      q: "Is there a file size limit?",
      a: "No. Because everything runs on your device, the only limit is your device's memory, so even very large PDFs work on a computer.",
    },
    {
      q: "How is it different from other online PDF tools?",
      a: "Many online PDF tools upload your file to their servers and limit how often or how much you can use them for free. Yours PDF does the work in your browser, so your file stays private and there is nothing to limit.",
    },
    {
      q: "Does it work on a phone?",
      a: "Yes. It works in any modern browser on a phone, tablet or computer, with nothing to install.",
    },
  ],
};

export const TOOL_GUIDES: Record<string, PageGuide> = {
  "/merge": {
    label: "Organize",
    howToTitle: "How to merge PDF files",
    steps: [
      { title: "Add your PDFs", text: "Drop in or choose every PDF you want to combine. You can add more at any time." },
      { title: "Put them in order", text: "Drag the files into the order you want them to appear in the final PDF." },
      { title: "Merge and download", text: "Merge them into one PDF and save it to your device." },
    ],
    faq: [
      { q: "How many PDFs can I merge at once?", a: "As many as you like. There is no limit on the number of files or their size." },
      {
        q: "Does merging reduce quality?",
        a: "No. Pages are copied into the new PDF exactly as they are, so text stays sharp and selectable and images are not re-compressed.",
      },
      PRIVATE,
      { q: "Is merging PDFs free?", a: "Yes, completely free with no sign-up and no watermark on the result." },
    ],
  },
  "/split": {
    label: "Organize",
    howToTitle: "How to split a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to split." },
      {
        title: "Choose how to split",
        text: "Type page ranges such as 1-3, 7, split every N pages, or save every page as its own PDF.",
      },
      { title: "Download", text: "Save the new PDF. When there are several files, they download together as a .zip." },
    ],
    faq: [
      {
        q: "How do I extract certain pages from a PDF?",
        a: "Choose custom ranges and type the pages you want, for example 1-3, 7. Tick the option to save them together as one PDF, or keep each range as its own file.",
      },
      { q: "Can I save every page as a separate PDF?", a: "Yes. Choose to split every page, and you get one PDF per page in a .zip." },
      { q: "Does splitting reduce quality?", a: "No. Pages are copied as they are, so text stays selectable and nothing is re-compressed." },
      PRIVATE,
    ],
  },
  "/organize": {
    label: "Organize",
    howToTitle: "How to reorder and delete PDF pages",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF. Every page appears as a thumbnail." },
      {
        title: "Arrange the pages",
        text: "Drag pages into a new order, rotate, duplicate or delete them, and add blank pages or pages from another PDF.",
      },
      { title: "Save", text: "Save the reorganized PDF to your device." },
    ],
    faq: [
      { q: "How do I delete pages from a PDF?", a: "Add the PDF, delete the pages you don't need from the page grid, then save." },
      { q: "Can I add pages from another PDF?", a: "Yes. Add pages from a second PDF, or insert blank pages, then drag them where you want them." },
      { q: "Can I undo my changes?", a: "Yes. You can undo all changes and start again from the original before saving." },
      PRIVATE,
    ],
  },
  "/rotate": {
    label: "Organize",
    howToTitle: "How to rotate a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to rotate." },
      { title: "Choose the rotation", text: "Turn it left, right or upside down, on every page or just a page range, with a live preview." },
      { title: "Download", text: "Save the rotated PDF. The rotation is kept when you open it anywhere." },
    ],
    faq: [
      { q: "Can I rotate only some pages?", a: "Yes. Enter a page range and only those pages are turned." },
      { q: "Is the rotation permanent?", a: "Yes. It is saved in the PDF, so the pages open the right way up in any PDF reader." },
      { q: "Does rotating reduce quality?", a: "No. Only the page orientation changes; the content is untouched." },
      PRIVATE,
    ],
  },
  "/compress": {
    label: "Optimize",
    howToTitle: "How to compress a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to make smaller." },
      {
        title: "Pick a setting",
        text: "Choose Smallest, Recommended or Best quality, or fine-tune it, and see the expected file size for each before you start.",
      },
      { title: "Compress and download", text: "Compress the PDF and save the smaller file." },
    ],
    faq: [
      {
        q: "How much smaller will my PDF get?",
        a: "It depends on the file. PDFs with large images or scans shrink the most. The expected size for each setting is shown before you compress, so there is no guesswork.",
      },
      {
        q: "Will the text still be selectable?",
        a: "No. Compression turns each page into an image, so text can no longer be selected or searched. Keep your original if you need that.",
      },
      { q: "Is there a file size limit?", a: "No. You can compress PDFs of any size, as often as you like." },
      PRIVATE,
    ],
  },
  "/size": {
    label: "Optimize",
    howToTitle: "How to reduce a PDF to a specific size",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF that needs to fit an upload limit." },
      { title: "Type the target size", text: "Enter the size you need, such as 100 KB, 200 KB or 2 MB." },
      { title: "Download", text: "You get the best quality that fits the target." },
    ],
    faq: [
      {
        q: "How do I reduce a PDF to 200 KB or 100 KB?",
        a: "Type 200 KB (or 100 KB) as the target. The PDF is first shrunk without any quality loss; if that is not enough, it is compressed at the highest quality that still fits.",
      },
      {
        q: "What if the PDF can't get that small?",
        a: "You are told the smallest size the PDF can reach, so you can pick a target of at least that.",
      },
      {
        q: "Can it make a PDF bigger?",
        a: "Yes. Some upload forms need a minimum size, so you can pad a smaller PDF up to the target. The pages look exactly the same.",
      },
      PRIVATE,
    ],
  },
  "/edit": {
    label: "Edit",
    howToTitle: "How to edit text in a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to edit." },
      {
        title: "Edit the page",
        text: "Click existing text to change or remove it and see its font, size and colour. Add new text and draw shapes in any colour.",
      },
      { title: "Save", text: "Save the edited PDF to your device." },
    ],
    faq: [
      {
        q: "Can I change the existing text in a PDF?",
        a: "Yes. Select text on the page to replace or remove it. Its font, size and colour are shown so you can match them.",
      },
      {
        q: "Can I edit a scanned PDF?",
        a: "A scanned page is a picture of text, so there is no text to change. You can still add your own text and shapes on top.",
      },
      { q: "Is editing PDFs free?", a: "Yes. There is no limit on how many edits you make or how big the file is." },
      PRIVATE,
    ],
  },
  "/watermark": {
    label: "Edit",
    howToTitle: "How to remove or add a PDF watermark",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF." },
      {
        title: "Remove or add",
        text: "To remove a watermark, paint over part of it with the brush. To add one, type text or choose an image, then set its position, rotation and pages.",
      },
      { title: "Download", text: "Check the live before and after preview, then save the PDF." },
    ],
    faq: [
      {
        q: "How does watermark removal work?",
        a: "Paint over part of the watermark and its colour is detected. If the watermark is drawn into the PDF, it is removed from the file itself and the text stays sharp. If it is part of an image, such as a scan, those pixels are cleaned instead.",
      },
      { q: "Can I add my logo as a watermark?", a: "Yes. Choose an image watermark, then set its size, position, rotation and the pages it goes on." },
      {
        q: "Can I remove any watermark?",
        a: "Only remove watermarks from documents you own or have permission to change.",
      },
      PRIVATE,
    ],
  },
  "/crop": {
    label: "Edit",
    howToTitle: "How to crop a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to crop." },
      { title: "Set the margins", text: "Trim the same amount from every side, or each side separately, and preview what will be cut." },
      { title: "Download", text: "Save the cropped PDF." },
    ],
    faq: [
      { q: "Can I crop each side by a different amount?", a: "Yes. Unlink the values to set the top, bottom, left and right margins separately." },
      { q: "Does cropping reduce quality?", a: "No. Only the visible page area changes; text stays sharp and selectable." },
      PRIVATE,
    ],
  },
  "/resize": {
    label: "Edit",
    howToTitle: "How to change the page size of a PDF",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF you want to resize." },
      { title: "Choose a size", text: "Pick A4, A5, A3, Letter, Legal, Tabloid, or enter a custom size in mm or inches." },
      { title: "Download", text: "Save the resized PDF." },
    ],
    faq: [
      {
        q: "Is the content stretched to fit?",
        a: "No. Each page is scaled to fit the new size without changing its proportions, and centred on the page.",
      },
      { q: "How do I convert a Letter PDF to A4?", a: "Choose A4 as the new size and save. Landscape pages stay landscape." },
      { q: "Does resizing reduce quality?", a: "No. Text and graphics are scaled, not turned into images, so they stay sharp." },
      PRIVATE,
    ],
  },
  "/colors": {
    label: "Edit",
    howToTitle: "How to make a PDF grayscale or black and white",
    steps: [
      { title: "Add a PDF", text: "Drop in or choose the PDF." },
      {
        title: "Adjust the colours",
        text: "Choose grayscale, black & white or invert, or tune brightness, contrast and saturation with a live preview.",
      },
      { title: "Download", text: "Save the adjusted PDF." },
    ],
    faq: [
      {
        q: "Why make a PDF black and white?",
        a: "It saves ink when printing, and black & white makes faint scans easier to read.",
      },
      {
        q: "Will the text still be selectable?",
        a: "No. Adjusting colours turns each page into an image, so text can no longer be selected or searched.",
      },
      PRIVATE,
    ],
  },
};

export const guideForPath = (path: string): PageGuide | null => (path === "/" ? HOME_GUIDE : TOOL_GUIDES[path] ?? null);
