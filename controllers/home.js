module.exports = {
    homePage: async (req, res) => {
        try {
            // If you have a Recipe model, you can fetch recipes from DB
            // const recipes = await Recipe.find()
            
            // For now, we use an empty array
          

            // Render the home page
            res.status(200).render('home.ejs')
        } catch (err) {
            console.error(err)

            // If there is an error, send 404 page
            res.status(404).render('404.ejs', { message: "Page not found" })
        }
    }
}
