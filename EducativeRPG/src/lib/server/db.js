import postgres from "postgres";
import { DB } from "$app/env/private";

const conn = postgres(DB);

export default conn;