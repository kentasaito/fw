async function to64(url) {
  const res = await fetch(url);
  const blob = await res.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export const items = new Map([
  ["0", {
    name: "Isaac Newton",
    quote:
      "If I have seen further it is by standing on the shoulders of Giants.",
    image: await to64("/modules/ui/carousel/images/0.jpg"),
  }],
  ["1", {
    name: "Marie Curie",
    quote: "Nothing in life is to be feared, it is only to be understood.",
    image: await to64("/modules/ui/carousel/images/1.jpg"),
  }],
  ["2", {
    name: "Albert Einstein",
    quote: "Imagination is more important than knowledge.",
    image: await to64("/modules/ui/carousel/images/2.jpg"),
  }],
  ["3", {
    name: "Charles Darwin",
    quote:
      "It is not the strongest of the species that survives, nor the most intelligent, but the one most responsive to change.",
    image: await to64("/modules/ui/carousel/images/3.jpg"),
  }],
  ["4", {
    name: "Michael Faraday",
    quote:
      "Nothing is too wonderful to be true if it be consistent with the laws of nature.",
    image: await to64("/modules/ui/carousel/images/4.jpg"),
  }],
]);
