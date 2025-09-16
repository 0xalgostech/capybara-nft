import AUTH from "./auth";
import Blessing from "./blessing";

const API = (router: any) => {
    // APIs for Auth
    // router.post("/registry", AUTH.registry);
    // router.post("/login", AUTH.login);
    // router.post("/g-login", AUTH.glogin);
    // router.post("/password-reset", AUTH.passwordreset);
    // router.get("/reset/:userId/:token", AUTH.handlereset);
    // router.get("/user-verify/:userId/:token", AUTH.handleverify);

    router.post("/blessingNftMint", Blessing.blessingNftMint)
    router.get("/blessingNftDistribution", Blessing.blessingNftDistribution)
};

export default API;
