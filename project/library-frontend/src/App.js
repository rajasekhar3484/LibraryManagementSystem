import React, { useState, useEffect } from "react";

export default function App() {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [bookForm, setBookForm] = useState({ title: "", author: "", isbn: "", quantity: 0 });
  const [memberForm, setMemberForm] = useState({ name: "", email: "", phone: "" });

  const [borrowBookId, setBorrowBookId] = useState("");
  const [borrowMemberId, setBorrowMemberId] = useState("");

  const [deleteBookId, setDeleteBookId] = useState("");
  const [deleteMemberId, setDeleteMemberId] = useState("");

  useEffect(() => {
    fetchBooks();
    fetchMembers();
    fetchBorrow();
  }, []);

  const fetchBooks = async () => {
    const res = await fetch("http://localhost:8080/api/books");
    setBooks(await res.json());
  };

  const fetchMembers = async () => {
    const res = await fetch("http://localhost:8080/api/members");
    setMembers(await res.json());
  };

  const fetchBorrow = async () => {
    const res = await fetch("http://localhost:8080/api/borrow");
    setBorrowRecords(await res.json());
  };

  const addBook = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:8080/api/books", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(bookForm)
    });
    setBookForm({ title: "", author: "", isbn: "", quantity: 0 });
    fetchBooks();
  };

  const addMember = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:8080/api/members", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(memberForm)
    });
    setMemberForm({ name: "", email: "", phone: "" });
    fetchMembers();
  };

  const deleteBook = async () => {
    await fetch(`http://localhost:8080/api/books/${deleteBookId}`, { method: "DELETE" });
    setDeleteBookId("");
    fetchBooks();
  };

  const deleteMember = async () => {
    await fetch(`http://localhost:8080/api/members/${deleteMemberId}`, { method: "DELETE" });
    setDeleteMemberId("");
    fetchMembers();
  };

  const borrowBook = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:8080/api/borrow/${borrowBookId}/member/${borrowMemberId}`, { method: "POST" });
    setBorrowBookId("");
    setBorrowMemberId("");
    fetchBooks();
    fetchBorrow();
  };

  const returnBook = async (id) => {
    await fetch(`http://localhost:8080/api/borrow/return/${id}`, { method: "POST" });
    fetchBooks();
    fetchBorrow();
  };

  return (
    <div className="p-4 space-y-6">

      <h1 className="text-xl font-bold">Library Management System</h1>

      {/* === BOOKS === */}
      <section className="space-y-4">
        <h2 className="font-semibold">Add Book</h2>
        <form onSubmit={addBook} className="space-y-2">
          <input className="border p-1 w-full" value={bookForm.title} placeholder="Title" onChange={(e)=> setBookForm({...bookForm,title:e.target.value})} />
          <input className="border p-1 w-full" value={bookForm.author} placeholder="Author" onChange={(e)=> setBookForm({...bookForm,author:e.target.value})} />
          <input className="border p-1 w-full" value={bookForm.isbn} placeholder="ISBN" onChange={(e)=> setBookForm({...bookForm,isbn:e.target.value})} />
          <input className="border p-1 w-full" type="number" value={bookForm.quantity} placeholder="Quantity" onChange={(e)=> setBookForm({...bookForm,quantity:parseInt(e.target.value)})}/>
          <button type="submit" className="bg-gray-200 p-1 rounded">Add Book</button>
        </form>

        <div className="space-y-2">
          <input className="border p-1 w-full" value={deleteBookId} placeholder="Book ID to delete" onChange={(e)=> setDeleteBookId(e.target.value)}/>
          <button onClick={deleteBook} className="bg-gray-200 p-1 rounded">Delete Book</button>
        </div>

        <ul className="list-disc ml-6">
          {books.map(b => (<li key={b.id}>{b.id} — {b.title} ({b.author})</li>))}
        </ul>
      </section>

      {/* === MEMBERS === */}
      <section className="space-y-4">
        <h2 className="font-semibold">Add Member</h2>
        <form onSubmit={addMember} className="space-y-2">
          <input className="border p-1 w-full" value={memberForm.name} placeholder="Name" onChange={(e)=> setMemberForm({...memberForm,name:e.target.value})} />
          <input className="border p-1 w-full" value={memberForm.email} placeholder="Email" onChange={(e)=> setMemberForm({...memberForm,email:e.target.value})} />
          <input className="border p-1 w-full" value={memberForm.phone} placeholder="Phone" onChange={(e)=> setMemberForm({...memberForm,phone:e.target.value})} />
          <button type="submit" className="bg-gray-200 p-1 rounded">Add Member</button>
        </form>

        <div className="space-y-2">
          <input className="border p-1 w-full" value={deleteMemberId} placeholder="Member ID to delete" onChange={(e)=> setDeleteMemberId(e.target.value)}/>
          <button onClick={deleteMember} className="bg-gray-200 p-1 rounded">Delete Member</button>
        </div>

        <ul className="list-disc ml-6">
          {members.map(m => (<li key={m.id}>{m.id} — {m.name}</li>))}
        </ul>
      </section>

      {/* === BORROW === */}
      <section className="space-y-4">
        <h2 className="font-semibold">Borrow / Return</h2>
        <form onSubmit={borrowBook} className="space-y-2">
          <select className="border p-1 w-full" value={borrowBookId} onChange={e=> setBorrowBookId(e.target.value)}>
            <option value="">Select Book</option>
            {books.map(b=> (<option key={b.id} value={b.id}>{b.title}</option>))}
          </select>
          <select className="border p-1 w-full" value={borrowMemberId} onChange={e=> setBorrowMemberId(e.target.value)}>
            <option value="">Select Member</option>
            {members.map(m=> (<option key={m.id} value={m.id}>{m.name}</option>))}
          </select>
          <button type="submit" className="bg-gray-200 p-1 rounded">Borrow</button>
        </form>

        <ul className="list-disc ml-6">
          {borrowRecords.map(br=> (
            <li key={br.id}>
              {br.book.title} → {br.member.name} ({br.borrowDate})
              {!br.returnDate && (
                <button className="ml-2 bg-gray-200 rounded p-1" onClick={()=> returnBook(br.id)}>Return</button>
              )}
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}
