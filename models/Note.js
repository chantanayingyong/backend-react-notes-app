import { Schema, model } from "mongoose";

//Schema = แผนผังข้อมูล ซึ่งต้องกำหนด data type
const NoteSchema = new Schema({
  title: {type: String, required: true},
  content: {type: String, required: true},
  tags: {type: [String], default: []},
  createOn: {type: Date, default: new Date().getTime() }, //line นี้ Mongoose จะทำให้เอง
});

// },{timestamps} ); ใช้ timestamp ของ mongo แทรกแทนการใช้ JS สร้าง createon (createat)

export const Note = model("Note", NoteSchema)