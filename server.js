const express = require('express')

const app = express()

const inventory = [
      { name: 'Candle', qty: 4 },
      { name: 'Cheese', qty: 10 },
      { name: 'Phone', qty: 1 },
      { name: 'Tent', qty: 0 },
      { name: 'Torch', qty: 5 }
    ]

app.get('/', (req, res) => {
    inventory.forEach((item, index) => {
        console.log(item.name)
    })

    res.render('home.ejs', {
        banana: 'Hello',
        player: {
            name: 'friend'
        }, 
        inventory: inventory,
    })
})

app.get('/about', (req, res) => {
    res.render('about.ejs')
})

app.get('/:itemId', (req, res) => {
    // res.send(req.params.itemId)
    // res.send(inventory[req.params.itemId])
    res.render('show.ejs', {
        item: inventory[req.params.itemId]
    })
})


app.listen(3000, () => {
    console.log('Listening on port 3000')
})