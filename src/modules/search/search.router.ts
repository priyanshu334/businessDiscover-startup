import { Router } from "express";
import { SearchController } from "./search.controller";

const SearchRouter = Router()

SearchRouter.get("/", SearchController.search)

export default SearchRouter