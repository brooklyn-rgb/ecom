import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IAuditLog extends Document {
  user?: Types.ObjectId;
  action: string;
  entityType: 'user' | 'product' | 'order' | 'category' | 'payment' | 'coupon' | 'deal' | 'other';
  entityId?: Types.ObjectId;
  changes?: {
    before?: Record<string, any>;
    after?: Record<string, any>;
    fields: string[];
  };
  ipAddress?: string;
  userAgent?: string;
  status: 'success' | 'failure' | 'warning';
  error?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const AuditLogSchema = new Schema<IAuditLog>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  action: {
    type: String,
    required: true,
    trim: true,
  },
  entityType: {
    type: String,
    enum: ['user', 'product', 'order', 'category', 'payment', 'coupon', 'deal', 'other'],
    required: true,
  },
  entityId: {
    type: Schema.Types.ObjectId,
  },
  changes: {
    before: {
      type: Schema.Types.Mixed,
    },
    after: {
      type: Schema.Types.Mixed,
    },
    fields: [String],
  },
  ipAddress: String,
  userAgent: String,
  status: {
    type: String,
    enum: ['success', 'failure', 'warning'],
    default: 'success',
  },
  error: String,
  metadata: {
    type: Schema.Types.Mixed,
  },
}, {
  timestamps: { createdAt: true, updatedAt: false },
});

// Indexes for efficient querying
AuditLogSchema.index({ createdAt: -1 });
AuditLogSchema.index({ user: 1, createdAt: -1 });
AuditLogSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
AuditLogSchema.index({ action: 1, createdAt: -1 });
AuditLogSchema.index({ status: 1, createdAt: -1 });

// Create TTL index for auto-deletion after 90 days (compliance)
AuditLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

const AuditLog = mongoose.models.AuditLog as mongoose.Model<IAuditLog> || 
  mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);

export default AuditLog;