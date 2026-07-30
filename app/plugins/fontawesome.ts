import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faArrowUpRightFromSquare, faCode, faMountain, faGlobe } from '@fortawesome/pro-light-svg-icons'

library.add(faGithub, faLinkedin, faEnvelope, faArrowUpRightFromSquare, faCode, faMountain, faGlobe)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('FontAwesomeIcon', FontAwesomeIcon)
})
