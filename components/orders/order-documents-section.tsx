import { CheckCircle2, FileText } from "lucide-react";
import type { OrderDocument } from "@/types/domain/order-detail";
import { ConfigItem, DetailSection } from "./order-detail-primitives";

export interface OrderDocumentsSectionProps {
  documents: OrderDocument[];
}

export function OrderDocumentsSection({
  documents,
}: OrderDocumentsSectionProps) {
  return (
    <DetailSection
      title="Documents & Print Configurations"
      icon={FileText}
    >
      <div className="flex flex-col gap-4">
        {documents.map((document) => (
          <div
            key={document.id}
            className="flex flex-col gap-4 rounded-panel border border-line bg-surface-soft p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <FileText
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary"
                />
                <span className="font-display text-sm font-semibold leading-5 text-brand">
                  {document.fileName}
                </span>
                <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
                  ({document.fileSize})
                </span>
              </div>
              {document.processed ? (
                <CheckCircle2
                  aria-hidden="true"
                  className="size-4 text-success-strong"
                />
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4">
              <ConfigItem label="Paper" value={document.configuration.paper} />
              <ConfigItem
                label="Type"
                value={document.configuration.colorMode}
              />
              <ConfigItem label="Sides" value={document.configuration.sides} />
              <ConfigItem
                label="Copies"
                value={document.configuration.copies}
              />
              <ConfigItem label="Pages" value={document.configuration.pages} />
              <ConfigItem
                label="Binding"
                value={document.configuration.binding}
              />
              <ConfigItem label="Extras" value={document.configuration.extras} />
            </div>
          </div>
        ))}
      </div>
    </DetailSection>
  );
}
