import Container from "@/components/shared/container";
import { getCompanyProfileAction } from "@/features/company/actions/get-company";
import { getCustomersForInvoiceAction } from "@/features/customers/actions/customer-actions";
import { getNextPiNumber } from "@/features/invoices/actions/create-invoice";
import { InvoiceGenerator } from "@/features/invoices/components/invoice-generator";

export default async function NewInvoicePage() {
  const [result, piNumber, companyData] = await Promise.all([
    getCustomersForInvoiceAction(),
    getNextPiNumber(),
    getCompanyProfileAction(),
  ]);

  return (
    <section className="min-h-screen bg-muted/25">
      <Container className="flex h-full flex-col py-6 lg:py-8">
        <div className="mb-6 flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Invoice studio
          </p>
          <h1 className="text-2xl font-bold tracking-tight">
            New Proforma Invoice
          </h1>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Choose a saved customer and build your print-ready document.
          </p>
        </div>
        <div className="min-h-[calc(100vh-13rem)]">
          <InvoiceGenerator
            update={false}
            customers={result.ok ? result.data : []}
            piNumber={piNumber}
            company={companyData}
          />
        </div>
      </Container>
    </section>
  );
}
