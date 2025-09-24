import twitter from "../icons/twitter.png"
import facebook from "../icons/facebook.png"
import insta from "../icons/insta.png"
import linkedin from "../icons/linkedin.png"
import git from "../icons/git.png"


export default function Footer() {
    return (
        <footer>
            <img src={twitter} alt="twitter logo" />
            <img src={facebook} alt="facebook logo" />
            <img src={insta} alt="insta logo" />
            <img src={linkedin} alt="linkedin logo" />
            <img src={git} alt="git logo" />
        </footer>
    )
}