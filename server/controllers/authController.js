const register = (req, res) => {

    console.log(req.body);

    res.json({
        message: "Register API is working!",
        data: req.body
    });

};

module.exports = { register };