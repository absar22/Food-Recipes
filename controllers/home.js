module.exports = {
    homePage: async (req, res) => {
        try {
            res.status(200).render('home.ejs')
        } catch (err) {
            console.error(err)
             // If there is an error, send 404 page
            res.status(404).render('404.ejs', { message: "Page not found" })
        }
    }
}
