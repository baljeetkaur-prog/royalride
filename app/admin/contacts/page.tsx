import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/authOptions";
import connectToMongo from "@/lib/mongodb";
import Contact from "@/models/Contact";
import "./ContactAdminPage.css";
import Link from "next/link";

const ITEMS_PER_PAGE = 15;

export const dynamic = "force-dynamic";

export default async function ContactAdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  // 🔐 Protect this page
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login"); // change if needed
  }

  // ✅ Safely unwrap searchParams
  const resolvedSearchParams = searchParams
    ? await searchParams
    : { page: "1" };

  // ✅ Ensure valid page number
  const pageNumber = parseInt(resolvedSearchParams.page || "1", 10);
  const currentPage = pageNumber > 0 ? pageNumber : 1;

  await connectToMongo();

  const totalContacts = await Contact.countDocuments();
  const totalPages = Math.ceil(totalContacts / ITEMS_PER_PAGE);

  const skip = (currentPage - 1) * ITEMS_PER_PAGE;

  const contacts = await Contact.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(ITEMS_PER_PAGE)
    .lean();

  return (
    <div className="contact-admin-page">
      <h2>Contact Queries</h2>

      {contacts.length === 0 ? (
        <p>No queries found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="contact-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact: any) => (
                <tr key={contact._id.toString()}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.subject}</td>
                  <td className="message-cell">{contact.message}</td>
                  <td>
                    {new Date(contact.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          {currentPage > 1 && (
            <Link href={`?page=${currentPage - 1}`} className="page-btn">
              ← Previous
            </Link>
          )}

          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages && (
            <Link href={`?page=${currentPage + 1}`} className="page-btn">
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}