import axios from 'axios'

const instant = axios.create({
    baseURL: "http://localhost:3000/",
})

export default instant;