export const setupInterceptors = (api, getToken,logout) => {

  api.interceptors.request.use(
    (config) => {

      const token = getToken()
      //console.log("Interceptor token:", token)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      return config
    },
    (error) => Promise.reject(error)
  )

  api.interceptors.response.use(
    (response) => response,

    async (error) => {

      const status = error.response?.status

      if (status === 401) {
        console.log("Session expired")

        /* if (onLogout) {
          onLogout()
        } */
      } 

      if (status === 403) {
        console.log("Access forbidden")
      }

      return Promise.reject(error)
    }
  )


}

