const { createApp } = Vue;

createApp({
    data() {
        return {
            images: [
                {
                    id: 1,
                    src: "images/image1.jpg",
                    alt: "Image 1"
                },
                {
                    id: 2,
                    src: "images/image2.jpg",
                    alt: "Image 2"
                },
                {
                    id: 3,
                    src: "images/image3.jpg",
                    alt: "Image 3"
                }
            ]
        };
    }
}).mount("#app");