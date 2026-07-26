const storageService = {
  getFilePreview(imageUrl) {
    return imageUrl;
  },

  async uploadFile() {
    throw new Error("Upload not implemented. Images are stored as URLs.");
  },
};

export default storageService;