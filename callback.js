function getuser(id, callback) {
    setTimeout(() => {
        console.log("user fetched");
        const user ={
            id : 106,
            name : "John Doe"

        }
       callback(null, user);
    }, 1000);
}
function getProfile(id, callback) {
setTimeout(() => {
        console.log("profile fetched");
        const profile ={
            username: "John Doe",
            location: "New York",
        }
       callback(null, profile);
    }, 1000);
}

function getPosts(id, callback) {
    setTimeout(() => {
        console.log("posts fetched");
        const posts = ["post1", "post2", "post3"];
       callback(null, posts);
    }, 1000);
}

getuser(1, function(error, user) {
    if (error) {
        console.error("Error fetching user:", error);
        return;
    }
    getProfile(user.id, function(error, profile) {
        if (error) {
            console.error("Error fetching profile:", error);
            return;
        }
        getPosts(user.id, function(error, posts) {
            if (error) {
                console.error("Error fetching posts:", error);
                return;
            }
            console.log("User:", user);
            console.log("Profile:", profile);
            console.log("Posts:", posts);
        });
    });
});