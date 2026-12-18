"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown, LayoutGrid, Plus, Sparkles, Trash2, X } from "lucide-react";
import { addCard, deleteCard, initialColumns, moveCard, moveCardWithinColumn, renameColumn, type Column } from "./board";

const accents = ["gold", "blue", "purple", "coral", "green"];

export default function Home() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [editingColumn, setEditingColumn] = useState<string | null>(null);
  const [columnDraft, setColumnDraft] = useState("");
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [notice, setNotice] = useState("");
  const [dropTarget, setDropTarget] = useState<{ cardId: string; after: boolean } | null>(null);

  function createCard(columnId: string) {
    if (!title.trim()) return;
    setColumns((current) => addCard(current, columnId, title, details, `card-${Date.now()}`));
    setTitle("");
    setDetails("");
    setAddingTo(null);
    setNotice("Card added");
  }

  function saveColumn(columnId: string) {
    setColumns((current) => renameColumn(current, columnId, columnDraft));
    setEditingColumn(null);
  }

  function handleDrop(event: React.DragEvent<HTMLElement>, columnId: string, targetCardId?: string, insertAfter = false) {
    event.preventDefault();
    const cardId = event.dataTransfer.getData("text/card-id");
    if (cardId) {
      setColumns((current) => moveCard(current, cardId, columnId, targetCardId, insertAfter));
      setNotice(targetCardId && columnId === columns.find((column) => column.cards.some((card) => card.id === cardId))?.id ? "Card reordered" : "Card moved");
    }
    setDropTarget(null);
  }

  function handleCardDragOver(event: React.DragEvent<HTMLElement>, cardId: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    const after = event.clientY > event.currentTarget.getBoundingClientRect().top + event.currentTarget.offsetHeight / 2;
    setDropTarget((current) => current?.cardId === cardId && current.after === after ? current : { cardId, after });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#board" aria-label="Orbit board"><span className="brand-mark"><Sparkles size={19} /></span><span>orbit<span className="brand-dot">.</span></span></a>
        <div className="workspace-switch"><div className="workspace-avatar">N</div><div className="workspace-copy"><span>YOUR WORKSPACE</span><strong>Northstar Studio</strong></div><ChevronDown size={16} /></div>
        <div className="nav-label">BOARD</div>
        <nav className="side-nav" aria-label="Board navigation"><a href="#board" className="nav-item active"><LayoutGrid size={17} /> Product launch</a></nav>
        <div className="sidebar-bottom"><div className="user-profile"><div className="user-avatar">AM</div><div className="user-copy"><strong>Alex Morgan</strong><span>Workspace owner</span></div></div></div>
      </aside>

      <main className="main-area" id="board">
        <header className="topbar"><div className="breadcrumbs"><span>Northstar Studio</span><span className="crumb-separator">/</span><strong>Product launch</strong></div><div className="top-actions"><div className="top-avatar">AM</div></div></header>

        <section className="board-content">
          <div className="board-kicker"><span className="kicker-dot" /> PROJECT BOARD</div>
          <div className="board-title-row"><div><h1>Product launch</h1><p>Plan, track, and ship your next big thing.</p></div></div>
          <div className="board-toolbar"><div className="view-tabs"><span className="view-tab active"><LayoutGrid size={15} /> Board</span></div><div className="toolbar-right"><span className="board-caption">5 columns</span></div></div>

          <div className="board" role="region" aria-label="Kanban board" onDragOver={(event) => event.preventDefault()}>
            {columns.map((column, index) => (
              <section className={`column column-${accents[index]}`} key={column.id} aria-label={column.name} onDrop={(event) => handleDrop(event, column.id)}>
                <div className="column-heading"><div className="column-title-wrap"><span className="column-indicator" />{editingColumn === column.id ? <form onSubmit={(event) => { event.preventDefault(); saveColumn(column.id); }}><input autoFocus aria-label="Column name" value={columnDraft} onChange={(event) => setColumnDraft(event.target.value)} onBlur={() => saveColumn(column.id)} onKeyDown={(event) => { if (event.key === "Escape") { setColumnDraft(column.name); setEditingColumn(null); } }} /></form> : <button className="column-name" onClick={() => { setEditingColumn(column.id); setColumnDraft(column.name); }}>{column.name}</button>}<span className="card-count">{column.cards.length}</span></div></div>
                <div className="card-list">
                  {column.cards.map((card) => (
                    <article className={`task-card${dropTarget?.cardId === card.id ? dropTarget.after ? " drop-after" : " drop-before" : ""}`} key={card.id} draggable onDragStart={(event) => { event.dataTransfer.setData("text/card-id", card.id); event.dataTransfer.effectAllowed = "move"; setDropTarget(null); }} onDragOver={(event) => handleCardDragOver(event, card.id)} onDrop={(event) => { event.stopPropagation(); handleDrop(event, column.id, card.id, dropTarget?.cardId === card.id && dropTarget.after); }}>
                      <div className="card-topline"><span className="card-grip" aria-hidden="true" /><button className="delete-card" aria-label={`Delete ${card.title}`} onClick={() => { setColumns((current) => deleteCard(current, card.id)); setNotice("Card deleted"); }}><Trash2 size={15} /></button></div>
                      <h3>{card.title}</h3><p>{card.details}</p>
                      <div className="card-footer"><label className="move-label">Move<select aria-label={`Move ${card.title} to column`} value={column.id} onChange={(event) => { setColumns((current) => moveCard(current, card.id, event.target.value)); setNotice("Card moved"); }}><option value={column.id}>to…</option>{columns.filter((item) => item.id !== column.id).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><div className="reorder-controls"><button aria-label={`Move ${card.title} up`} disabled={column.cards[0].id === card.id} onClick={() => setColumns((current) => moveCardWithinColumn(current, card.id, -1))}><ArrowUp size={13} /></button><button aria-label={`Move ${card.title} down`} disabled={column.cards.at(-1)?.id === card.id} onClick={() => setColumns((current) => moveCardWithinColumn(current, card.id, 1))}><ArrowDown size={13} /></button></div></div>
                    </article>
                  ))}
                  {addingTo === column.id && <form className="new-card-form" onSubmit={(event) => { event.preventDefault(); createCard(column.id); }}><input autoFocus aria-label="Card title" placeholder="Card title" value={title} onChange={(event) => setTitle(event.target.value)} /><textarea aria-label="Card details" placeholder="Add a few details..." value={details} onChange={(event) => setDetails(event.target.value)} /><div className="form-actions"><button type="button" className="cancel-add" onClick={() => { setAddingTo(null); setTitle(""); setDetails(""); }}><X size={15} /> Cancel</button><button type="submit" className="save-card"><Check size={14} /> Add card</button></div></form>}
                </div>
                {addingTo !== column.id && <button className="add-card-button" onClick={() => setAddingTo(column.id)}><Plus size={16} /> Add a card</button>}
              </section>
            ))}
          </div>
          <footer className="board-footer"><span>Changes reset when you refresh</span></footer>
        </section>
        <div className="toast" role="status" aria-live="polite" key={notice}>{notice}</div>
      </main>
    </div>
  );
}
