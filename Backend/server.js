import express from 'express'
import cors from 'cors'
const app = express()
app.use(cors())

app.get('/' , (req,res)=>
{
    res.send('Hello Bhai')
})


app.origin = '*';
app.get('/api/jokes' , (req,res)=>
{
    const jokes = [
        {
            id:1,
            joke: "Why don't scientists trust atoms? Because they make up everything!"
        },
        {
            id:2,
            joke: "Why did the scarecrow win an award? Because he was outstanding in his field!"
        },
        {
            id:3,
            joke: "Why don't skeletons fight each other? They don't have the guts."
        }
    ];
    res.json(jokes)
})

app.listen(process.env.port || 3000 , ()=>
{
    console.log('Server is running on Port 3000');
})