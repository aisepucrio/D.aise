"""adiciona coluna is_pinned na tabela projects

Permite que cada usuário fixe projetos favoritos na sidebar e filtre por
"Fixados" no dashboard de projetos.

Revision ID: 0002_add_project_is_pinned
Revises: 0001_initial
Create Date: 2026-12-16
"""
import sqlalchemy as sa
from alembic import op

revision = "0002_add_project_is_pinned"
down_revision = "0001_initial"
branch_labels = None
depends_on = None


def _has_column(table_name: str, column_name: str) -> bool:
    inspector = sa.inspect(op.get_bind())
    return any(col["name"] == column_name for col in inspector.get_columns(table_name))


def upgrade() -> None:
    # Idempotente: em bancos novos, 0001_initial cria todas as tabelas a partir
    # de Base.metadata (que já inclui is_pinned); em bancos existentes, adiciona a coluna.
    if not _has_column("projects", "is_pinned"):
        op.add_column(
            "projects",
            sa.Column(
                "is_pinned",
                sa.Boolean(),
                nullable=False,
                server_default=sa.text("false"),
            ),
        )


def downgrade() -> None:
    if _has_column("projects", "is_pinned"):
        op.drop_column("projects", "is_pinned")
