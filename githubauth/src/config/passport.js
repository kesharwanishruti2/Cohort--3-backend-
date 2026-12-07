import "dotenv/config"; 
import { Strategy as GitHubStrategy } from "passport-github2";
import passport from "passport";

passport.use(
    new GitHubStrategy(
        {
            clientID: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
            callbackURL: process.env.GITHUB_CALLBACK_URL
        },
        (accessToken, refreshToken, profile, done) => {
            console.log(profile);
            return done(null, profile);
        }
    )
);


export default passport