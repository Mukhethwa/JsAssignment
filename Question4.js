const post = {
    username: "TechExplorer",
    caption: "Coding the future, one line at a time!",
    likes: 42,
    comments: ["Great post!", "Keep it up!"],
    
    // Method to increase likes
    addLike() {
        this.likes += 1;
        console.log("Post liked! New count:", this.likes);
    }
};

// Object Destructuring
const { username, caption } = post;

console.log(`User: ${username}`);
console.log(`Caption: ${caption}`);

// Calling the method
post.addLike();