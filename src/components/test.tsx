import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function Test() {
  useEffect(() => {
    async function test() {
      const { data, error } = await supabase
        .from("guestbook")
        .select("*");

      console.log(data);
      console.log(error);
    }

    test();
  }, []);

  return null;
}