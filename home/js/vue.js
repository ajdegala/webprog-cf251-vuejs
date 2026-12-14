
const { createApp } = Vue;

createApp({
    data() {
        return {
            profile: {
                name: "Ashly Jude Degala",
                course: "Computer Science",
                specialization: "Software Systems",
                summary: "Passionate about technology, continuous learning, and developing useful applications.",
                about: "Hello, I'm Ashly Jude Degala, a Computer Science student specializing in Software Systems. I am interested in technology and continuously developing my knowledge and understanding of the field.",
                goal: "My goal is to become a successful IT professional, continuously improve my technical skills, and build useful applications that can help others."
            },

            education: {
                course: "Computer Science",
                specialization: "Specialization in Software Systems"
            },

            experiences: [
                {
                    title: "Programming",
                    description: "Basic knowledge of programming concepts and languages."
                },
                {
                    title: "Web Development",
                    description: "Basic knowledge of website development and design."
                },
                {
                    title: "Database",
                    description: "Basic knowledge of database concepts and management."
                }
            ],

            interests: [
                {
                    title: "Gaming",
                    description: "Playing video games during my free time."
                },
                {
                    title: "Movies",
                    description: "Watching movies across different genres."
                }
            ],

            images: [
                {
                    src: "images/image1.jpg",
                    alt: "Gallery image 1",
                    caption: "Image 1"
                },
                {
                    src: "images/image2.jpg",
                    alt: "Gallery image 2",
                    caption: "Image 2"
                },
                {
                    src: "images/image3.jpg",
                    alt: "Image 3",
                    caption: "Image 3"
                }
                {
                    src: "images/image4.png",
                    alt: "Spider-Man",
                    caption: "Spider-Man"
                }
            ]
        };
    }
}).mount("#app");
