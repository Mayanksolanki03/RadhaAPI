const product = require("../models/product");

//3rd step
const getAllProducts = async (req, res) => {
    //13th --> so on step now we get data in db
    // const Products = await product.find({ company:"samsung" })
    // const Products = await product.find({})  --> to get all data
    // const Products = await product.find(req.query) // it get filtered data


    const { company, name, feature, sort, select } = req.query; // agar ye hoga toh bs ye search hoga agar if(name) hoga toh uske basis par bhi search hoga 

    const queryObject = {};

    if (company) {
        queryObject.company = company;
    }
    if (name) {
        //   queryObject.name=name;
        queryObject.name = { $regex: name, $options: "i" }
    }
    if (feature) {
        queryObject.feature = feature;
    }

    let apiData = product.find(queryObject);
    //agar sort ha tabhi sort hoga warna nahiii
    if (sort) {
        //  let sortFix = sort.replace(","," ");  it will give you only 1 data elemnt not many 
        let sortFix = sort.split(",").join(" ");
        apiData = apiData.sort(sortFix);
    }
    if (select) {
        //  let selectFix = select.replace(","," "); it will give you only 1 data elemnt not many 
        let selectFix = select.split(",").join(" ");
        apiData = apiData.select(selectFix);
    }

let page= Number(req.query.page) || 1;
let limit = Number(req.query.limit) || 3;

let skip=(page - 1)* limit;
apiData=apiData.skip(skip).limit(limit);


    console.log(queryObject);

    const Products = await apiData;
    res.status(200).json({ Products, nbHits: Products.length });
}



const getAllProductsTesting = async (req, res) => {
    console.log(req.query)
    //  const Products = await product.find(req.query);  --->>> it is only gives you req.query what u have written in Query only that 
    const Products = await product.find(req.query).skip(3);
    res.status(200).json({ Products, nbHits: Products.length });
}

module.exports = { getAllProducts, getAllProductsTesting }