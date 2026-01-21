import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://qcpiwvuaufzbwjjlpbar.supabase.co/rest/v1',
    headers: {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjcGl3dnVhdWZ6YndqamxwYmFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMTA3MzAsImV4cCI6MjA4NDU4NjczMH0.myn_-F6Li38MlRowoUZKSSgnyYcWxkzhMOikgWH1sas",
        authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjcGl3dnVhdWZ6YndqamxwYmFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMTA3MzAsImV4cCI6MjA4NDU4NjczMH0.myn_-F6Li38MlRowoUZKSSgnyYcWxkzhMOikgWH1sas"
    }
})