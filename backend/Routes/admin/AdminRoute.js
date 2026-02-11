import express from 'express'
import { createAdmin, loginAdmin, logout, updateProfile } from '../../Controllers/adminController.js';
import { isAuthentication } from '../../middleware/isAuthentication.js';
import { uploadAdminPhoto} from '../../utilities/multer.js';
const router = express.Router();

router.post("/create",createAdmin)
router.post("/admin/login", loginAdmin)
router.get("/logout",logout)
router.put('/updateAdmin',isAuthentication,uploadAdminPhoto,updateProfile)

export default router;