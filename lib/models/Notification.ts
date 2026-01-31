import mongoose, { Schema, Document, Types } from 'mongoose';

export interface INotification extends Document {
  user: Types.ObjectId;
  title: string;
  message: string;
  type: 'order' | 'promotion' | 'system' | 'alert' | 'shipping';
  data?: Record<string, any>;
  read: boolean;
  actionUrl?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ['order', 'promotion', 'system', 'alert', 'shipping'],
    required: true,
  },
  data: {
    type: Schema.Types.Mixed,
  },
  read: {
    type: Boolean,
    default: false,
  },
  actionUrl: String,
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  },
  expiresAt: Date,
}, {
  timestamps: true,
});

// Indexes
NotificationSchema.index({ user: 1, read: 1, createdAt: -1 });
NotificationSchema.index({ type: 1, priority: 1 });
NotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
NotificationSchema.index({ createdAt: -1 });

// Auto-mark old notifications as read after expiration
NotificationSchema.pre('save', function(next) {
  if (this.expiresAt && this.expiresAt < new Date()) {
    this.read = true;
  }

});

const Notification = mongoose.models.Notification as mongoose.Model<INotification> || 
  mongoose.model<INotification>('Notification', NotificationSchema);

export default Notification;