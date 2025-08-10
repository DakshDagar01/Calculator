import {Router} from 'express'
import {getAnswer}  from '../controllers/answerController.js'

const router=Router()

router.route('/').post(getAnswer)

export default router

