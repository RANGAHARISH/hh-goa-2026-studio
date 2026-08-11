declare module 'qrcode' {
  const qrcode: {
    toString(
      text: string,
      options: any,
      callback: (err: any, string: string) => void
    ): void;
    toDataURL(text: string, options?: any): Promise<string>;
  };
  export default qrcode;
}

declare module 'canvas-confetti' {
  const confetti: (options?: any) => Promise<null> | void;
  export default confetti;
}

declare module 'heic2any' {
  const heic2any: (options: { blob: Blob; toType?: string; quality?: number }) => Promise<Blob | Blob[]>;
  export default heic2any;
}
